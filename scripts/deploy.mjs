// Publishes ./dist to the gh-pages branch (served by GitHub Pages).
import { execSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'
const run = (cmd, cwd = 'dist') => execSync(cmd, { cwd, stdio: 'inherit' })
const remote = execSync('git remote get-url origin').toString().trim()
writeFileSync('dist/.nojekyll', '')
run('git init -q -b gh-pages')
run('git add -A')
run('git -c core.autocrlf=false commit -q -m "Deploy site"')
run(`git push -f ${remote} gh-pages`)
run('node -e "require(\'fs\').rmSync(\'.git\',{recursive:true,force:true})"')
console.log('Deployed to gh-pages.')
