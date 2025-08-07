#!/usr/bin/env node

/**
 * Entry point for OAuth-enabled Notion MCP Server
 * 
 * This script starts the Notion MCP server with OAuth 2.0 support.
 * It can run in either stdio mode or HTTP mode with OAuth endpoints.
 */

import { startOAuthServer } from '../src/oauth/oauth-server.js'

// Start the OAuth server with command line arguments
startOAuthServer().catch((error) => {
  console.error('Failed to start OAuth server:', error)
  process.exit(1)
})
