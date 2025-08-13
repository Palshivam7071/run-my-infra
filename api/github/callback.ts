// This is a serverless function that can be deployed on Vercel, Netlify, etc.
// It is NOT part of your frontend React code.

// Define the expected request and response types for clarity.
interface RequestBody {
  code: string;
}

// This handler will be exported for the serverless environment to use.
export default async function handler(request: Request) {
  // We only accept POST requests for this endpoint.
  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method Not Allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const { code } = (await request.json()) as RequestBody;
    const clientId = process.env.REACT_APP_GITHUB_CLIENT_ID;
    const clientSecret = process.env.REACT_APP_GITHUB_CLIENT_SECRET;

    if (!code) {
      return new Response(JSON.stringify({ error: 'No code provided' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Exchange the code for an access token
    const tokenResponse = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code: code,
      }),
    });

    const tokenData = await tokenResponse.json();

    if (tokenData.error) {
        throw new Error(tokenData.error_description || 'Failed to fetch access token');
    }

    const { access_token } = tokenData;

    // Use the access token to get user information
    const userResponse = await fetch('https://api.github.com/user', {
        headers: {
            Authorization: `token ${access_token}`,
        },
    });

    const userData = await userResponse.json();

    // Return the access token and user data to the frontend
    return new Response(JSON.stringify({ 
        accessToken: access_token,
        user: {
            login: userData.login,
            avatarUrl: userData.avatar_url,
            email: userData.email,
        }
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (error: any) {
    console.error(error);
    return new Response(JSON.stringify({ error: error.message || 'An internal error occurred' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

// For Vercel, we need to export a config to specify the runtime.
export const config = {
  runtime: 'edge', 
};