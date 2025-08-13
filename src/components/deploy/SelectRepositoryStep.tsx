import React, { useState, useEffect } from 'react';

// --- TYPE DEFINITIONS ---
// Describes the shape of a single repository object
interface Repository {
  name: string;
  kind: 'Public' | 'Private';
  type: 'Node.js' | 'React' | 'Python' | 'Next.js';
}

// Describes the props this component expects
interface SelectRepositoryStepProps {
  user: { email: string };
  onRepoSelected: (selection: { repository: string; branch: string }) => void;
  onBack: () => void; // Function to go back to the 'connect' state
}

// --- MOCK API FUNCTIONS ---
// In a real app, these would be in an `api.ts` file and make actual network requests.
const fetchUserRepos = async (): Promise<Repository[]> => {
  console.log('Fetching user repositories...');
  // Simulate a network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return [
    { name: 'api-backend', kind: 'Private', type: 'Node.js' },
    { name: 'my-awesome-app', kind: 'Public', type: 'React' },
    { name: 'data-pipeline', kind: 'Private', type: 'Python' },
    { name: 'blog-nextjs', kind: 'Public', type: 'Next.js' },
  ];
};

const fetchRepoFiles = async (repoName: string): Promise<string[]> => {
  console.log(`Fetching files for ${repoName}...`);
  await new Promise(resolve => setTimeout(resolve, 300));
  // Return different file structures based on the repo name for a realistic preview
  const fileMap: { [key: string]: string[] } = {
    'api-backend': ['src/', 'public/', 'package.json', 'README.md', 'tsconfig.json'],
    'my-awesome-app': ['src/', 'public/', 'package.json', 'README.md', 'vite.config.ts'],
    'data-pipeline': ['scripts/', 'data/', 'main.py', 'requirements.txt'],
    'blog-nextjs': ['app/', 'components/', 'public/', 'package.json', 'next.config.js'],
  };
  return fileMap[repoName] || [];
};


// --- REACT COMPONENT ---
const SelectRepositoryStep: React.FC<SelectRepositoryStepProps> = ({ user, onRepoSelected, onBack }) => {
  // --- STATE MANAGEMENT ---
  const [repos, setRepos] = useState<Repository[]>([]);
  const [selectedRepo, setSelectedRepo] = useState<string>('');
  const [selectedBranch, setSelectedBranch] = useState<string>('main');
  const [repoFiles, setRepoFiles] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // --- DATA FETCHING EFFECTS ---
  // Effect to load the list of repositories when the component first renders.
  useEffect(() => {
    const loadRepos = async () => {
      setIsLoading(true);
      const userRepos = await fetchUserRepos();
      setRepos(userRepos);
      if (userRepos.length > 0) {
        setSelectedRepo(userRepos[0].name); // Default to the first repo
      }
      setIsLoading(false);
    };
    loadRepos();
  }, []); // Empty dependency array means this runs only once on mount

  // Effect to update the file preview whenever the selected repository changes.
  useEffect(() => {
    if (selectedRepo) {
      const loadFiles = async () => {
        const files = await fetchRepoFiles(selectedRepo);
        setRepoFiles(files);
      };
      loadFiles();
    }
  }, [selectedRepo]); // This effect re-runs whenever `selectedRepo` changes

  // --- HANDLER FUNCTIONS ---
  const handleNext = () => {
    onRepoSelected({ repository: selectedRepo, branch: selectedBranch });
  };

  const currentRepoInfo = repos.find(r => r.name === selectedRepo);

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-lg font-semibold text-gray-800 mb-6">Connect Your GitHub Repository</h2>
      
      {/* GitHub Connection Success Banner */}
      <div className="border border-gray-200 bg-white rounded-lg p-4 mb-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <svg className="w-6 h-6 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
            <div>
              <h3 className="font-semibold text-gray-700">GitHub Connection</h3>
              <p className="text-gray-500 text-sm">Successfully connected as <span className="font-medium text-gray-800">{user.email}</span></p>
            </div>
          </div>
          <button onClick={onBack} className="text-sm text-gray-600 hover:text-red-600 font-medium">Disconnect</button>
        </div>
      </div>

      {/* Main Content Box */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
        {/* Repository Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Select Repository</label>
          <div className="relative">
            <select
              value={selectedRepo}
              onChange={(e) => setSelectedRepo(e.target.value)}
              className="w-full appearance-none bg-white border border-gray-300 rounded-md py-2 px-3 pr-28 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={isLoading}
            >
              {isLoading ? <option>Loading repositories...</option> : repos.map(repo => <option key={repo.name} value={repo.name}>{repo.name}</option>)}
            </select>
            {currentRepoInfo && (
              <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                <span className="text-xs font-semibold text-gray-500 mr-2">{currentRepoInfo.kind}</span>
                <span className="bg-gray-100 text-gray-700 text-xs font-medium px-2 py-0.5 rounded-full">{currentRepoInfo.type}</span>
              </div>
            )}
          </div>
        </div>

        {/* Branch Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Select Branch</label>
          <select
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
            className="w-full bg-white border border-gray-300 rounded-md py-2 px-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="main">main (Default)</option>
            <option value="develop">develop</option>
            <option value="staging">staging</option>
          </select>
        </div>

        {/* Repository Preview */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-2">Repository Preview</h3>
          <div className="bg-gray-50 border border-gray-200 rounded-md p-4 h-40 overflow-y-auto">
            {isLoading ? <p className="text-gray-500">Loading...</p> : (
              <ul className="text-gray-700 text-sm space-y-1">
                {repoFiles.map(file => (
                  <li key={file} className="flex items-center font-mono">
                    <svg className="w-4 h-4 mr-2 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                      {file.endsWith('/') ? <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"></path> : <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd"></path>}
                    </svg>
                    {file}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-end mt-8">
        <button
          onClick={handleNext}
          disabled={!selectedRepo || isLoading}
          className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Next: AWS Setup &rarr;
        </button>
      </div>
    </div>
  );
};

export default SelectRepositoryStep;