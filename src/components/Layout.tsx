import { NavLink, Outlet } from 'react-router-dom'
import { Container } from './ui'
import ThemeToggle from './ThemeToggle'
import { profile } from '../data/content'

const navItems = [
  { to: '/', label: '首页', end: true },
  { to: '/project', label: '项目详解' },
  { to: '/about', label: '关于我' },
  { to: '/contact', label: '联系' },
]

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b hairline bg-ink/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <NavLink to="/" className="flex items-center gap-2">
          <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" aria-hidden className="h-7 w-7" />
          <span className="codeface text-base font-semibold tracking-tight text-paper">
            @{profile.displayHandle}
          </span>
          <span className="hidden text-xs text-faint sm:inline">作品集</span>
        </NavLink>
        <div className="flex items-center gap-1 sm:gap-3">
          <nav className="flex items-center gap-1 sm:gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `rounded px-2.5 py-1.5 text-sm transition-colors sm:px-3 ${
                    isActive ? 'text-seal' : 'text-mute hover:text-paper'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </Container>
    </header>
  )
}

function Footer() {
  return (
    <footer className="border-t hairline py-10">
      <Container>
        <div className="flex flex-col gap-4 text-sm text-mute sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <span className="codeface text-paper">@{profile.displayHandle}</span>
            <span className="text-xs text-faint">
              个人求职 Demo：源于科大讯飞标书编写业务经历的独立重构，未复用任何公司代码或数据；
              演示所用招标文件、公司与人员均为合成虚构内容，效果与真实生产系统差距明显。
            </span>
          </div>
          <div className="flex flex-col gap-1 text-xs sm:text-right">
            <a className="link-quiet" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <a
              className="codeface text-faint link-quiet"
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              @{profile.githubHandle}
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Nav />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
