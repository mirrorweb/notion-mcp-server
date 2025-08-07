/**
 * OAuth module for Notion MCP Server
 * 
 * This module provides OAuth 2.0 authentication support for the Notion MCP server,
 * allowing users to authenticate with their Notion accounts instead of using
 * static integration tokens.
 */

export { OAuthManager, type OAuthConfig, type OAuthTokens, type OAuthState } from './oauth-manager.js'
export { OAuthMCPProxy, createOAuthMCPProxy, getOAuthConfigFromEnv } from './oauth-proxy.js'
export { startOAuthServer } from './oauth-server.js'
