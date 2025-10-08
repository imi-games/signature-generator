// query selector helper
const qs = selector => document.querySelector(selector)

// create template root element
const template = document.createElement("div")
// load template content into root
template.innerHTML = await fetch("assets/templates/default.html").then(resp => resp.text())
// get output element
const output = qs("#output")

// social links mapping
const socialLinks = {
  github: "https://github.com/",
  google: "mailto:",
  whatsapp: "https://wa.me/",
  facebook: "https://www.facebook.com/",
  linkedin: "https://www.linkedin.com/in/",
  instagram: "https://instagram.com/",
  x: "https://x.com/"
}

// method to generate signature
const generateSignature = () => {
  // create output signature
  const signature = template.cloneNode(true)
  // get personal info input values
  const name = qs("#name-input").value.trim() || "Your Name"
  const title = qs("#title-input").value.trim() || "Your Job Title"
  const email = qs("#email-input").value.trim() || "your.name@company.com"
  const mobile = qs("#mobile-input").value.trim() || "+94123456789"
  // set personal info on signature
  signature.querySelector("#name").innerHTML = name
  signature.querySelector("#title").innerHTML = title
  signature.querySelector("#email").innerHTML = email
  signature.querySelector("#email").setAttribute("href", `mailto:${email}`)
  signature.querySelector("#mobile").innerHTML = mobile
  signature.querySelector("#mobile").setAttribute("href", `tel:${mobile}`)
  // for each social link
  Object.keys(socialLinks).forEach(key => {
    // get social link handle input
    const handle = qs(`#${key}-input`).value.trim()
    // get social url
    const url = `${socialLinks[key]}${handle}`
    // check handle value
    handle
      // set social url on anchor element
      ? signature.querySelector(`#${key}`).setAttribute("href", url)
      // remove anchor element
      : signature.querySelector(`#${key}`).remove()
  })
  // get all elements with id attribute
  const elements = signature.querySelectorAll("[id]")
  // for each element
  Array.from(elements).forEach(element => {
    // remove id attribute
    element.removeAttribute("id")
  })
  // set signature on output
  output.innerHTML = signature.innerHTML
}

// get action button
const button = qs("button")

// method to copy signature
const copySignature = async () => {
  try {
    // copy signature to clipboard
    await navigator.clipboard.write([
      new ClipboardItem({
        "text/html": new Blob([output.innerHTML], { type: "text/html" }),
        "text/plain": new Blob([output.innerText], { type: "text/plain" })
      })
    ])
    // display on button text
    button.innerHTML = "Copied!"
  } catch (err) {
    // display error on button text
    button.innerHTML = "Copy Failed!"
  }
  // reset button text
  setTimeout(() => button.innerHTML = "Copy Signature", 1000)
}

// copy signature on button click
button.addEventListener("click", copySignature)

// generate signature on inputs change
window.addEventListener("input", generateSignature)

// generate signature on load
generateSignature()
