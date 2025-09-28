const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const monorepoRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);

// Watch all files in the monorepo
config.watchFolders = [monorepoRoot];

// Map our aliases for Metro bundler
config.resolver.alias = {
  '@': path.resolve(projectRoot, 'src'),
  '@/components': path.resolve(projectRoot, 'src/components'),
  '@/screens': path.resolve(projectRoot, 'src/screens'),
  '@/services': path.resolve(projectRoot, 'src/services'),
  '@/utils': path.resolve(projectRoot, 'src/utils'),
  '@/types': path.resolve(projectRoot, 'src/types'),
  '@/store': path.resolve(projectRoot, 'src/store'),
  '@/hooks': path.resolve(projectRoot, 'src/hooks'),
};

// Include monorepo node_modules
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(monorepoRoot, 'node_modules'),
];

// Enable symlinks
config.resolver.unstable_enableSymlinks = true;

module.exports = config;