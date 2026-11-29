import { permanentRedirect } from 'next/navigation';

export default function MegacracksPage() {
  permanentRedirect('/?section=megacracks#collection');
}
