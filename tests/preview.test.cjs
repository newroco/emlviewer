const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const test = require('node:test')
const vm = require('node:vm')

const source = fs.readFileSync(path.join(__dirname, '..', 'src', 'script.js'), 'utf8')
	.replace(/^import .+$/gm, '')

async function preview(elements) {
	const content = { innerHTML: '' }
	const errors = []
	const sidebar = {
		isConnected: true,
		querySelector: selector => selector === '.mail-content' ? content : elements[selector] || null,
	}
	const context = {
		OCA: {},
		generateUrl: () => '/emlparse',
		axios: { get: () => Promise.resolve({ data: '<p>Email preview</p>' }) },
		document: { getElementById: () => null },
		console: { error: error => errors.push(error) },
		registerFileAction: () => {},
		isPublicShare: () => false,
		DefaultType: { DEFAULT: 0 },
	}
	vm.runInNewContext(source, context)
	context.OCA.FilesEmlViewer.PreviewEml.displayParsedEmail('/sample.eml', '', sidebar)
	await new Promise(resolve => setImmediate(resolve))
	assert.deepEqual(errors, [])
	assert.equal(content.innerHTML, '<p>Email preview</p>')
}

test('successful preview is retained when no raw-header toggle is present', async () => {
	await preview({})
})

test('raw-header toggle shows and hides its sidebar region and updates its label', async () => {
	let click
	const attributes = {
		'aria-controls': 'emlviewer-raw-headers',
		'aria-expanded': 'false',
	}
	const button = {
		textContent: 'Show full headers',
		dataset: { showLabel: 'Show full headers', hideLabel: 'Hide full headers' },
		getAttribute: name => attributes[name],
		setAttribute: (name, value) => { attributes[name] = value },
		addEventListener: (name, listener) => { click = listener },
	}
	let faded = true
	const region = {
		hidden: true,
		classList: { toggle: (name, force) => { faded = force } },
	}
	await preview({
		'#toggle-raw-headers': button,
		'#emlviewer-raw-headers': region,
	})
	click()
	assert.equal(region.hidden, false)
	assert.equal(faded, false)
	assert.equal(attributes['aria-expanded'], 'true')
	assert.equal(button.textContent, 'Hide full headers')
	click()
	assert.equal(region.hidden, true)
	assert.equal(faded, true)
	assert.equal(attributes['aria-expanded'], 'false')
	assert.equal(button.textContent, 'Show full headers')
})
