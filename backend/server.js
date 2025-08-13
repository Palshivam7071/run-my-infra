require('dotenv').config();
const express = require('express');
const cors = require('cors');
const AWS = require('aws-sdk');
const simpleGit = require('simple-git');
const path = require('path');
const fs = require('fs');
const { exec } = require('child_process');
const mime = require('mime-types');

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

function runCommand(command, cwd) {
    return new Promise((resolve, reject) => {
        exec(command, { cwd, maxBuffer: 1024 * 1024 * 5 }, (error, stdout, stderr) => {
            if (error) {
                console.error(`Command failed: ${command}\n${stderr}`);
                return reject(new Error(`Execution error: ${stderr}`));
            }
            console.log(stdout);
            resolve(stdout);
        });
    });
}

async function uploadDirectory(s3, directoryPath, bucketName, buildFolderName) {
    const buildDir = path.join(__dirname, 'temp-repo', buildFolderName);
    const files = fs.readdirSync(directoryPath);
    for (const file of files) {
        const filePath = path.join(directoryPath, file);
        const fileKey = path.relative(buildDir, filePath).replace(/\\/g, '/');
        
        if (fs.lstatSync(filePath).isDirectory()) {
            await uploadDirectory(s3, filePath, bucketName, buildFolderName);
        } else {
            const fileContent = fs.readFileSync(filePath);
            const contentType = mime.lookup(filePath) || 'application/octet-stream';
            await s3.putObject({ Bucket: bucketName, Key: fileKey, Body: fileContent, ContentType: contentType }).promise();
            console.log(`  Uploaded: ${fileKey}`);
        }
    }
}

app.post('/api/validate-aws', async (req, res) => {
    const { accessKeyId, secretAccessKey, region } = req.body;
    if (!accessKeyId || !secretAccessKey || !region) { return res.status(400).json({ success: false, message: 'Missing required credentials.' }); }
    try {
        const sts = new AWS.STS({ accessKeyId, secretAccessKey, region, httpOptions: { connectTimeout: 5000, timeout: 10000 } });
        await sts.getCallerIdentity().promise();
        return res.status(200).json({ success: true, message: 'AWS credentials verified successfully!' });
    } catch (error) {
        if (error.code === 'TimeoutError' || error.code === 'NetworkingError') { return res.status(400).json({ success: false, message: 'Could not connect to AWS. A network firewall or proxy might be blocking the connection.' }); }
        return res.status(400).json({ success: false, message: 'Invalid AWS credentials or permission denied.' });
    }
});

app.post('/api/deploy', async (req, res) => {
  console.log('Received request to START PRODUCTION DEPLOYMENT.');
  const { projectDetails, repoSelection, awsCredentials, appSettings } = req.body;

  if (!projectDetails || !repoSelection || !awsCredentials || !appSettings) {
    return res.status(400).json({ success: false, message: 'Missing critical configuration.' });
  }

  const TEMP_REPO_PATH = path.join(__dirname, 'temp-repo');

  try {
    const s3 = new AWS.S3({
      accessKeyId: awsCredentials.accessKeyId,
      secretAccessKey: awsCredentials.secretAccessKey,
      region: awsCredentials.region,
      httpOptions: { connectTimeout: 5000, timeout: 300000 }
    });

    const projectName = projectDetails.name.toLowerCase().replace(/[^a-z0-9-]/g, '');
    const bucketName = `${projectName}-${Date.now()}`;
    
    console.log(`--- Starting deployment for: ${projectDetails.name} ---`);

    console.log(`1. Cloning repository from ${repoSelection.repository}...`);
    fs.rmSync(TEMP_REPO_PATH, { recursive: true, force: true });
    await simpleGit().clone(`https://github.com/${repoSelection.repository}`, TEMP_REPO_PATH);
    console.log(`   ✅ Repo cloned successfully.`);

    console.log(`2. Installing dependencies and building project with command: "${appSettings.buildCommand}"...`);
    await runCommand(`npm install && ${appSettings.buildCommand}`, TEMP_REPO_PATH);
    console.log(`   ✅ Project built.`);
    
    const buildFolderName = appSettings.outputDir || 'dist';
    const buildFolderPath = path.join(TEMP_REPO_PATH, buildFolderName);

    if (!fs.existsSync(buildFolderPath)) {
        throw new Error(`Build failed: The specified output directory '${buildFolderName}' was not found after the build command completed.`);
    }

    console.log(`3. Creating and configuring S3 bucket: ${bucketName}`);
    await s3.createBucket({ Bucket: bucketName }).promise();
    await s3.deletePublicAccessBlock({ Bucket: bucketName }).promise();
    await s3.putBucketWebsite({
        Bucket: bucketName,
        WebsiteConfiguration: { IndexDocument: { Suffix: 'index.html' }, ErrorDocument: { Key: 'index.html' } },
    }).promise();
    const bucketPolicy = {
        Version: '2012-10-17',
        Statement: [{ Sid: 'PublicReadGetObject', Effect: 'Allow', Principal: '*', Action: ['s3:GetObject'], Resource: [`arn:aws:s3:::${bucketName}/*`] }]
    };
    await s3.putBucketPolicy({ Bucket: bucketName, Policy: JSON.stringify(bucketPolicy) }).promise();
    console.log(`   ✅ S3 bucket created and configured.`);

    console.log(`4. Uploading files from '${buildFolderName}' to S3...`);
    await uploadDirectory(s3, buildFolderPath, bucketName, buildFolderName);
    console.log(`   ✅ All files uploaded.`);

    fs.rmSync(TEMP_REPO_PATH, { recursive: true, force: true });
    console.log(`5. Cleaned up temporary files.`);

    const liveUrl = `http://${bucketName}.s3-website.${awsCredentials.region}.amazonaws.com`;
    console.log(`✅✅✅ DEPLOYMENT SUCCEEDED! Live URL: ${liveUrl}`);

    const deploymentResult = {
      projectName: projectDetails.name,
      liveUrl: liveUrl,
      deployedDate: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    };
    
    return res.status(200).json({ success: true, message: 'Deployment to S3 completed successfully!', data: deploymentResult });

  } catch (error) {
    console.error('--- PRODUCTION DEPLOYMENT FAILED ---', error);
    fs.rmSync(TEMP_REPO_PATH, { recursive: true, force: true });
    return res.status(500).json({ success: false, message: `Deployment failed: ${error.message}` });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});