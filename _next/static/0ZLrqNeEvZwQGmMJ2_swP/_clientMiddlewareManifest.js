self.__MIDDLEWARE_MATCHERS = [
  {
    "regexp": "^\\/alorentacar(?:\\/(_next\\/data\\/[^/]{1,}))?(?:\\/((?!api|media|_next|favicon.ico|icon.svg|apple-icon.png|robots.txt|sitemap.xml|brand).*))(\\.json|\\.rsc|\\.segments\\/.+\\.segment\\.rsc)?[\\/#\\?]?$",
    "originalSource": "/((?!api|media|_next|favicon.ico|icon.svg|apple-icon.png|robots.txt|sitemap.xml|brand).*)"
  }
];self.__MIDDLEWARE_MATCHERS_CB && self.__MIDDLEWARE_MATCHERS_CB()