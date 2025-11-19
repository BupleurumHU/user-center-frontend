import { GithubOutlined } from '@ant-design/icons';
import { DefaultFooter } from '@ant-design/pro-components';
import React from 'react';

const Footer: React.FC = () => {
  return (
    <DefaultFooter
      style={{
        background: 'none',
      }}
      copyright="Powered by Bupleurum"
      links={[
        {
          key: 'github',
          title: <div><GithubOutlined /> Bupleurum</div>,
          href: 'https://github.com/BupleurumHU',
          blankTarget: true,
        },
      ]}
    />
  );
};

export default Footer;
