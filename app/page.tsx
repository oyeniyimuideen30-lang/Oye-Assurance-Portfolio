import fs from 'node:fs'
import path from 'node:path'
import PortfolioClient from './PortfolioClient'

export default function Home() {
  const cvPath = path.join(process.cwd(), 'public', 'Oyeniyi-Muideen-CV.pdf')
  const hasCv = fs.existsSync(cvPath)

  return <PortfolioClient hasCv={hasCv} />
}
