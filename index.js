#!/usr/bin/env node

function isCool(inputString) {
  if (typeof inputString !== 'string') {
    return false;
  }
  return inputString.toLowerCase().includes('cool');
}

function main() {
  // Get command line arguments (skip first 2 which are node and script path)
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log('Usage: iscool "your string here"');
    console.log('Example: iscool "this is cool"');
    process.exit(1);
  }
  
  // Join all arguments into a single string
  const inputString = args.join(' ');
  const result = isCool(inputString);
  
  console.log(`Input: "${inputString}"`);
  console.log(`Contains "cool": ${result}`);
  
  // Exit with different codes based on result (useful for scripts)
  process.exit(result ? 0 : 1);
}

// Only run main if this file is executed directly
if (require.main === module) {
  main();
}

module.exports = { isCool };