import fs from 'fs'
const css = fs.readFileSync(new URL('./ref.css', import.meta.url), 'utf8')
const js = fs.readFileSync(new URL('./ref.js', import.meta.url), 'utf8')
const root = css.match(/:root\{[^}]+\}/)
console.log('ROOT\n', root ? root[0] : 'none')
const urls = [...js.matchAll(/["']([^"']+\.(?:png|jpg|jpeg|webp|svg))["']/g)].map(m => m[1])
console.log('\nURLS\n' + [...new Set(urls)].join('\n'))
const cn = [...js.matchAll(/[\u4e00-\u9fff]{2,20}/g)].map(m => m[0])
console.log('\nCN\n' + [...new Set(cn)].join(' | '))
