/** Default theme settings */
export const themeSettings: App.Theme.ThemeSetting = {
  themeScheme: 'light',
  grayscale: false,
  colourWeakness: false,
  recommendColor: false,
  themeColor: '#4f46e5',
  themeRadius: 8,
  otherColor: {
    info: '#0ea5e9',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#f43f5e'
  },
  isInfoFollowPrimary: true,
  layout: {
    mode: 'vertical',
    scrollMode: 'content'
  },
  page: {
    animate: true,
    animateMode: 'fade-slide'
  },
  header: {
    height: 56,
    breadcrumb: {
      visible: true,
      showIcon: true
    },
    multilingual: {
      visible: true
    },
    globalSearch: {
      visible: true
    }
  },
  tab: {
    visible: true,
    cache: true,
    height: 44,
    mode: 'chrome',
    closeTabByMiddleClick: false
  },
  fixedHeaderAndTab: true,
  sider: {
    inverted: false,
    width: 220,
    collapsedWidth: 64,
    mixWidth: 90,
    mixCollapsedWidth: 64,
    mixChildMenuWidth: 200,
    autoSelectFirstMenu: false
  },
  footer: {
    visible: true,
    fixed: false,
    height: 48,
    right: true
  },
  watermark: {
    visible: false,
    text: 'FootStat 足球数据分析',
    enableUserName: false,
    enableTime: false,
    timeFormat: 'YYYY-MM-DD HH:mm'
  },
  tokens: {
    light: {
      colors: {
        container: 'rgb(255, 255, 255)',
        layout: 'rgb(246, 248, 253)',
        inverted: 'rgb(15, 23, 42)',
        'base-text': 'rgb(15, 23, 42)'
      },
      boxShadow: {
        header: '0 1px 0 rgb(15, 23, 42, 0.06)',
        sider: '1px 0 0 rgb(15, 23, 42, 0.05)',
        tab: '0 1px 2px rgb(15, 23, 42, 0.04)'
      }
    },
    dark: {
      colors: {
        container: 'rgb(18, 26, 43)',
        layout: 'rgb(11, 18, 32)',
        'base-text': 'rgb(232, 238, 251)'
      }
    }
  }
};

/**
 * Override theme settings
 *
 * If publish new version, use `overrideThemeSettings` to override certain theme settings
 */
export const overrideThemeSettings: Partial<App.Theme.ThemeSetting> = {
  themeColor: '#4f46e5',
  themeRadius: 8,
  otherColor: {
    info: '#0ea5e9',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#f43f5e'
  },
  tokens: {
    light: {
      colors: {
        container: 'rgb(255, 255, 255)',
        layout: 'rgb(246, 248, 253)',
        inverted: 'rgb(15, 23, 42)',
        'base-text': 'rgb(15, 23, 42)'
      },
      boxShadow: {
        header: '0 1px 0 rgb(15, 23, 42, 0.06)',
        sider: '1px 0 0 rgb(15, 23, 42, 0.05)',
        tab: '0 1px 2px rgb(15, 23, 42, 0.04)'
      }
    }
  }
};
