import { useEffect, useState } from 'react';
import {
  LayoutDashboard,
  Code2,
  CreditCard,
  Key,
  Settings,
} from 'lucide-react';

interface NavItemDef {
  id: string;
  label: string;
  icon: any; /* Разрешаем любые Lucide-иконки без строгого конфликта типов */
}

const NAV_ITEMS: NavItemDef[] = [
  { id: 'home', label: 'Home', icon: LayoutDashboard },
  { id: 'parser', label: 'Parser', icon: Code2 },
  { id: 'subscription', label: 'Plans', icon: CreditCard },
  { id: 'keys', label: 'Keys', icon: Key },
  { id: 'settings', label: 'Settings', icon: Settings },
];

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const container = document.getElementById('dashboard-scroll');
    const handleScroll = () => {
      const el = container || window;
      const scrollY =
        el instanceof Window ? window.scrollY : (el as HTMLElement).scrollTop;
      setScrolled(scrollY > 200);
    };

    const target = container || window;
    target.addEventListener('scroll', handleScroll, { passive: true });
    return () => target.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`bottom-nav${scrolled ? ' scrolled' : ''}`}>
      {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          className={`nav-item${activeTab === id ? ' active' : ''}`}
          onClick={() => onTabChange(id)}
          title={label}
        >
          <Icon size={22} strokeWidth={1.6} />
          <span className="active-dot" />
        </button>
      ))}
    </nav>
  );
}
