type IconName = 'de' | 'ch';

interface IconsProps {
  iconName: IconName | string;
}

export default function Icons({ iconName }: IconsProps) {
  switch (iconName) {
    case 'ch':
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
          viewBox="0 0 301 301"
        >
          <g fill="none">
            <path fill="red" d="M.5.5h300v300H.5z" />
            <path fill="#FFF" d="M56.75 122.375h187.5v56.25H56.75z" />
            <path fill="#FFF" d="M122.375 56.75h56.25v187.5h-56.25z" />
          </g>
        </svg>
      );
    case 'de':
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          height="100%"
          width="167%"
          viewBox="0 0 301 181"
        >
          <g fill="none">
            <path fill="#000" d="M.5.5h300v180H.5z" />
            <path fill="#D00" d="M.5 60.5h300v120H.5z" />
            <path fill="#FFCE00" d="M.5 120.5h300v60H.5z" />
          </g>
        </svg>
      );
    default:
      return null;
  }
}
