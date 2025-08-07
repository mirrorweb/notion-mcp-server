#!/usr/bin/env node

/**
 * Build script for OAuth CLI binaries
 * 
 * This script builds standalone CLI executables for the OAuth-enabled 
 * Notion MCP server using esbuild.
 */

import { build } from 'esbuild'
import { readFileSync, writeFileSync, chmodSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const packageJson = JSON.parse(readFileSync(join(__dirname, '..', 'package.json'), 'utf-8'))

async function buildOAuthCLI() {
  console.log('🔨 Building OAuth-enabled Notion MCP Server CLI...')

  // Build the OAuth server entry point
  await build({
    entryPoints: [join(__dirname, 'start-oauth-server.ts')],
    bundle: true,
    platform: 'node',
    format: 'esm',
    target: 'node18',
    outfile: join(__dirname, '..', 'bin', 'notion-mcp-oauth.js'),
    external: ['@modelcontextprotocol/sdk'],
    banner: {
      js: '#!/usr/bin/env node',
    },
    define: {
      'process.env.NODE_ENV': '"production"',
    },
    minify: false, // Keep readable for debugging
    sourcemap: false,
  })

  // Make the output file executable
  const outputPath = join(__dirname, '..', 'bin', 'notion-mcp-oauth.js')
  chmodSync(outputPath, 0o755)

  console.log('✅ OAuth CLI built successfully!')
  console.log(`📦 Output: ${outputPath}`)
  console.log(`🔗 Version: ${packageJson.version}`)
}

buildOAuthCLI().catch((error) => {
  console.error('❌ Build failed:', error)
  process.exit(1)
})
