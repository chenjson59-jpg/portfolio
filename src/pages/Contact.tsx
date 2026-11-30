import { Link } from 'react-router-dom'
import { Container, SectionHeading } from '../components/ui'
import { profile } from '../data/content'

const channels = [
  { label: '邮箱', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'GitHub', value: profile.github, href: 'https://github.com/' },
  { label: '简历', value: 'PDF 简历下载', href: profile.resume },
]

export default function Contact() {
  return (
    <div className="border-b hairline">
      <Container className="py-14 sm:py-20">
        <SectionHeading title="简历与联系" note="欢迎通过以下任一方式联系；简历可直接下载。" />
        <div className="grid gap-4 sm:grid-cols-3">
          {channels.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.label === 'GitHub' ? '_blank' : undefined}
              rel="noreferrer"
              className="dossier block p-6 transition-colors hover:border-seal/60"
            >
              <div className="text-xs text-faint">{c.label}</div>
              <div className="mt-2 break-all text-sm text-paper">{c.value}</div>
            </a>
          ))}
        </div>
        <p className="mt-10 text-sm text-mute">
          也可以先回到
          <Link to="/project" className="link-quiet mx-1">项目详解</Link>
          深入了解这个系统的设计与实现。
        </p>
      </Container>
    </div>
  )
}
