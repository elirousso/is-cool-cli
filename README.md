# is-cool-cli 😎

A simple CLI tool that checks if a string contains the word "cool".

## Installation

```bash
npm install -g is-cool-cli
```

## Usage

```bash
# Basic usage
iscool "this is cool"
# Output: 
# Input: "this is cool"
# Contains "cool": true

# Case insensitive
iscool "COOL STUFF"
# Output:
# Input: "COOL STUFF" 
# Contains "cool": true

# Multiple words
iscool this is really cool stuff
# Output:
# Input: "this is really cool stuff"
# Contains "cool": true

# No match
iscool "this is warm"
# Output:
# Input: "this is warm"
# Contains "cool": false
```

## Exit Codes

- `0`: String contains "cool" 
- `1`: String does not contain "cool" or invalid usage

This makes it useful in shell scripts:

```bash
if iscool "cool beans"; then
  echo "It's cool!"
else
  echo "Not cool."
fi
```

## API

You can also use it as a Node.js module:

```javascript
const { isCool } = require('is-cool-cli');

console.log(isCool('cool stuff')); // true
console.log(isCool('warm weather')); // false
console.log(isCool('COOL BEANS')); // true (case insensitive)
```

## Examples

```bash
iscool "ice cold" # false
iscool "cool as a cucumber" # true  
iscool "school" # true (contains "cool")
iscool "warm" # false
```

## Why?

Sometimes you just need to know if something is cool. 🤷‍♂️

## License

MIT