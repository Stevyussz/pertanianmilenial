"use client"

import { useEffect } from "react"

const Admin = () => {
  useEffect(() => {
    // Load Netlify CMS
    if (window.netlifyIdentity) {
      window.netlifyIdentity.on("init", (user) => {
        if (!user) {
          window.netlifyIdentity.on("login", () => {
            document.location.href = "/admin/"
          })
        }
      })
    }

    // Import Netlify CMS
    import("netlify-cms-app").then(({ default: CMS }) => {
      CMS.init()
    })
  }, [])

  return (
    <div>
      <div id="nc-root"></div>
    </div>
  )
}

export default Admin
