self.__BUILD_MANIFEST = {
  "/": [
    "static/chunks/pages/index.js"
  ],
  "/_error": [
    "static/chunks/pages/_error.js"
  ],
  "/dashboard": [
    "static/chunks/pages/dashboard.js"
  ],
  "/login": [
    "static/chunks/pages/login.js"
  ],
  "__rewrites": {
    "afterFiles": [],
    "beforeFiles": [],
    "fallback": []
  },
  "sortedPages": [
    "/",
    "/_app",
    "/_error",
    "/api/auth/google-mock",
    "/api/auth/send-otp",
    "/api/auth/verify-otp",
    "/api/hello",
    "/dashboard",
    "/dashboard/[category]",
    "/login",
    "/signup"
  ]
};self.__BUILD_MANIFEST_CB && self.__BUILD_MANIFEST_CB()