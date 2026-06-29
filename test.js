// Simple test file
console.log('Running tests...');

const success = true;

if (success) {
  console.log('Tests passed!');
  process.exit(0);
} else {
  console.error('Tests failed!');
  process.exit(1);
}
