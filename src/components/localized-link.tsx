import { Link, type LinkProps } from 'react-router-dom';
import { useLanguage } from '../context/language-context';

export function LocalizedLink({ to, ...props }: LinkProps) {
  const { language } = useLanguage();
  if (typeof to === 'string' && to.startsWith('/') && !to.startsWith('//')) {
    const url = new URL(to, 'https://olamklinika.uz');
    if (language === 'uz') url.searchParams.set('lang', 'uz');
    return <Link to={url.pathname + url.search + url.hash} {...props} />;
  }
  return <Link to={to} {...props} />;
}
