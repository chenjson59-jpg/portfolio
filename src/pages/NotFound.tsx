import { Link } from 'react-router-dom'
import { Container } from '../components/ui'

export default function NotFound() {
  return (
    <Container className="py-28 text-center">
      <p className="codeface text-sm text-seal">404</p>
      <h1 className="mt-3 text-2xl font-semibold text-paper">没有这个页面</h1>
      <p className="mt-3 text-sm text-mute">链接可能已变更，回到首页继续浏览。</p>
      <Link
        to="/"
        className="mt-8 inline-block rounded-md border border-seal px-5 py-2.5 text-sm text-seal transition-colors hover:bg-seal hover:text-white"
      >
        返回首页
      </Link>
    </Container>
  )
}
