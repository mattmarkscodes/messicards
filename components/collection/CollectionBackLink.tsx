'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Icon } from './Icons';
export function CollectionBackLink({ owner = false }: {
  owner?: boolean;
}) {
  const router = useRouter();
  return <Link className="back-link" href={owner ? '/?owner=1#collection' : '/#collection'} onClick={event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    try {
      const prefix = owner ? 'mc_owner' : 'mc_collection';
      const saved = sessionStorage.getItem(prefix + '_return');
      if (saved && saved.startsWith('/') && !saved.startsWith('//')) {
        event.preventDefault();
        sessionStorage.setItem(prefix + '_restore', '1');
        router.push(saved, { scroll: false });
      }
    }
    catch { }
  }}>
    <Icon name="back" width="15" height="15" />{owner ? 'Owner collection' : 'The collection'}</Link>;
}
