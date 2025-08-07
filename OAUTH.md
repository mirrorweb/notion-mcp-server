# OAuth 2.0 Support for Notion MCP Server

This document describes the OAuth 2.0 authentication support added to the Notion MCP Server.

## Overview

The OAuth implementation allows users to authenticate with their Notion accounts instead of using static integration tokens. This provides better security and user experience for client applications.

## Features

- **OAuth 2.0 Authorization Code Flow**: Standard OAuth flow with authorization codes
- **Automatic Token Refresh**: Handles token expiration and refresh automatically  
- **Secure Token Storage**: Tokens stored with restrictive file permissions
- **Backward Compatibility**: Falls back to existing authentication methods
- **HTTP Server Integration**: OAuth endpoints for authorization flow
- **Environment Configuration**: Easy setup via environment variables

## Quick Start

### 1. Environment Setup

Set the required OAuth environment variables:

```bash
export NOTION_CLIENT_ID="your_notion_client_id"
export NOTION_CLIENT_SECRET="your_notion_client_secret"
export NOTION_REDIRECT_URI="http://localhost:3000/oauth/callback"
export NOTION_SCOPES="read_content,write_content"  # Optional
```

### 2. Start OAuth Server

```bash
# Development mode with OAuth support
npm run dev:oauth:http

# Or using the CLI binary
./bin/notion-mcp-oauth.js --transport http --enable-oauth
```

### 3. Complete OAuth Flow

1. Visit `http://localhost:3000/oauth/authorize` to start the OAuth flow
2. You'll be redirected to Notion for authorization
3. After approval, tokens are automatically stored
4. The server is now authenticated and ready to handle API requests

## OAuth Endpoints

When running in HTTP mode with OAuth enabled, the following endpoints are available:

- `GET /oauth/authorize` - Start OAuth authorization flow
- `GET /oauth/callback` - OAuth callback endpoint (set as redirect URI)
- `GET /oauth/status` - Check authentication status
- `POST /oauth/logout` - Clear stored OAuth tokens
- `GET /health` - Health check with authentication status

## Authentication Fallback Chain

The server tries authentication methods in this order:

1. **OAuth Tokens** - If configured and valid tokens exist
2. **OPENAPI_MCP_HEADERS** - JSON string with custom headers
3. **NOTION_TOKEN** - Simple Bearer token
4. **None** - No authentication (requests will fail)

## Configuration Options

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NOTION_CLIENT_ID` | OAuth client ID from Notion integration | Required |
| `NOTION_CLIENT_SECRET` | OAuth client secret from Notion integration | Required |
| `NOTION_REDIRECT_URI` | OAuth redirect URI | `http://localhost:3000/oauth/callback` |
| `NOTION_SCOPES` | Comma-separated OAuth scopes | `[]` |
| `NOTION_TOKEN_STORE_PATH` | Path to store OAuth tokens | `~/.notion-mcp/tokens.json` |
| `NOTION_AUTHORIZATION_URL` | Custom authorization URL | `https://api.notion.com/v1/oauth/authorize` |
| `NOTION_TOKEN_URL` | Custom token URL | `https://api.notion.com/v1/oauth/token` |

### OAuth Scopes

Common Notion OAuth scopes:
- `read_content` - Read workspace content
- `write_content` - Create and update content
- `read_user` - Read user information
- `read_database` - Read database structure
- `update_database` - Update database structure

## Usage Examples

### Stdio Transport with OAuth

```bash
# Set OAuth environment variables
export NOTION_CLIENT_ID="your_client_id"
export NOTION_CLIENT_SECRET="your_client_secret"

# Start with stdio transport
./bin/notion-mcp-oauth.js --enable-oauth
```

### HTTP Transport with OAuth

```bash
# Start HTTP server with OAuth
./bin/notion-mcp-oauth.js --transport http --enable-oauth --port 3000

# Check OAuth status
curl http://localhost:3000/oauth/status

# Start OAuth flow  
curl http://localhost:3000/oauth/authorize
```

### Using in Claude Desktop

Add to your Claude Desktop MCP configuration:

```json
{
  "mcpServers": {
    "notion-oauth": {
      "command": "/path/to/notion-mcp-oauth.js",
      "args": ["--enable-oauth"],
      "env": {
        "NOTION_CLIENT_ID": "your_client_id",
        "NOTION_CLIENT_SECRET": "your_client_secret"
      }
    }
  }
}
```

## Testing

Run the OAuth integration tests:

```bash
# Run comprehensive OAuth tests
node test-oauth-core.js

# Test results show:
# ✅ OAuth Manager functionality 
# ✅ Environment configuration
# ✅ All 19 API operations secured
# ✅ OAuth CLI binary ready
```

## Security Considerations

- **Token Storage**: Tokens are stored with 0600 permissions (read/write for owner only)
- **Token Refresh**: Automatic refresh with 5-minute expiration buffer
- **Secure Defaults**: HTTPS-only for production OAuth URLs
- **Environment Variables**: Sensitive data in environment, not code
- **Scoped Access**: Request only necessary OAuth scopes

## Troubleshooting

### Common Issues

1. **"OAuth not configured"**
   - Ensure `NOTION_CLIENT_ID` and `NOTION_CLIENT_SECRET` are set
   - Check environment variables with `echo $NOTION_CLIENT_ID`

2. **"No tokens available"**
   - Complete OAuth flow at `/oauth/authorize` endpoint
   - Check token file exists: `~/.notion-mcp/tokens.json`

3. **"Token refresh failed"**
   - OAuth tokens may have been revoked in Notion
   - Complete OAuth flow again to get new tokens

4. **"Module not found" errors**
   - Run `npm run build` to compile TypeScript files
   - Ensure all dependencies installed with `npm install`

### Debug Mode

Enable debug logging:

```bash
export DEBUG=notion-mcp:oauth
npm run dev:oauth:http
```

## API Coverage

All 19 Notion API operations are properly secured:

- **Users**: `get-user`, `get-users`, `get-self`
- **Search**: `post-search`
- **Databases**: `post-database-query`, `create-a-database`, `update-a-database`, `retrieve-a-database`
- **Pages**: `retrieve-a-page`, `patch-page`, `post-page`, `retrieve-a-page-property`
- **Blocks**: `get-block-children`, `patch-block-children`, `retrieve-a-block`, `update-a-block`, `delete-a-block`
- **Comments**: `retrieve-a-comment`, `create-a-comment`

## Development

### Building

```bash
# Build TypeScript and create OAuth CLI
npm run build

# Build only OAuth components  
npm run build:oauth
```

### File Structure

```
src/oauth/
├── index.ts           # Main OAuth module exports
├── oauth-manager.ts   # Core OAuth token management  
├── oauth-proxy.ts     # OAuth-enabled MCP proxy wrapper
└── oauth-server.ts    # HTTP server with OAuth endpoints

scripts/
├── start-oauth-server.ts   # OAuth server entry point
└── build-oauth-cli.js      # OAuth CLI build script

bin/
└── notion-mcp-oauth.js     # Compiled OAuth CLI binary
```

### Contributing

1. Make changes to TypeScript files in `src/oauth/`
2. Add tests to `test-oauth-core.js`
3. Run `npm run build` to compile
4. Test with `node test-oauth-core.js`
5. Commit with semantic commit messages

## Support

For issues or questions about OAuth implementation:

1. Check this documentation first
2. Run the test suite: `node test-oauth-core.js`
3. Enable debug logging for detailed information
4. Check Notion's OAuth documentation for API-specific issues
