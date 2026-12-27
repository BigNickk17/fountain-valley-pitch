// Publishes ./dist to the gh-pages branch (served by GitHub Pages).
import { execSync } from 'node:child_process'
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs'
const run = (cmd, cwd = 'dist') => execSync(cmd, { cwd, stdio: 'inherit' })
const remote = execSync('git remote get-url origin').toString().trim()
writeFileSync('dist/.nojekyll', '')
// GitHub Pages serves 404.html for unknown paths, so deep links like /menu still load the app
copyFileSync('dist/index.html', 'dist/404.html')
// real copies for each page, so shared links return 200 (link previews work)
for (const page of ['menu', 'parties', 'about']) {
  mkdirSync(`dist/${page}`, { recursive: true })
  copyFileSync('dist/index.html', `dist/${page}/index.html`)
}
run('git init -q -b gh-pages')
run('git add -A')
run('git -c core.autocrlf=false commit -q -m "Deploy site"')
run(`git push -f ${remote} gh-pages`)
run('node -e "require(\'fs\').rmSync(\'.git\',{recursive:true,force:true})"')
console.log('Deployed to gh-pages.')
