import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const contact = {
  address: '', hours: '', phone: '', instagramUrl: '', whatsappUrl: ''
}
const links = { home:'Home', story:'Our Story', menu:'Menu', experience:'Experience', gallery:'Gallery', visit:'Visit Us' }
const categories = ['Kopi & Drinks','Non-Coffee','Food & Sweets']
const items = [
  ['gula-melaka','Kopi Susu Gula Melaka',12,'Smooth coffee with creamy milk and gula Melaka sweetness.'],
  ['pandan-latte','Iced Pandan Latte',14,'A refreshing latte with a subtle pandan twist.'],
  ['americano','Classic Iced Americano',10,'A clean, refreshing coffee classic.'],
  ['strawberry-matcha','Strawberry Matcha',15,'Smooth matcha with a fruity strawberry layer.'],
  ['chocolate','Iced Chocolate',13,'Rich chocolate served chilled.'],
  ['honey-lemon','Honey Lemon Tea',11,'A refreshing balance of sweetness and citrus.'],
  ['kaya-toast','Kaya Butter Toast',9,'A familiar Malaysian breakfast favourite.'],
  ['cheesecake','Pandan Burnt Cheesecake',16,'Creamy cheesecake with a local pandan touch.'],
  ['toastie','Sambal Chicken Toastie',18,'A comforting toasted sandwich with a savoury local-inspired flavour.']
]
const features = [
  ['pandan','Pandan leaves and gula Melaka','Local roots','Celebrating the flavours and little traditions that make Malaysian cafe culture special.'],
  ['barista','A barista pouring latte art','Good coffee','Thoughtfully prepared drinks, familiar favourites and a little something new.'],
  ['friends','Friends laughing over coffee and cake','Good company','Because the best cafe moments are always better when shared.']
]
const photos = {
  window:'Rattan chairs beside the sunny café window', espresso:'Espresso pouring into a small glass',
  brunch:'Eggs on toast and two coffees in the afternoon sun', cake:'Pandan layer cake with shredded coconut',
  flowers:'Fresh hibiscus in a glass vase', cheers:'Two friends raising glasses of iced kopi'
}
const image = (file, alt) => `<img loading="lazy" width="412" height="412" src="assets/${file}.webp" alt="${alt}">`
const social = (url,label) => `<a ${url ? 'href="'+url+'"' : 'role="link" aria-disabled="true"'}>${label}${url?'':' · Demo'}</a>`
const components = {
  logo:'<a class="logo" href="#home">SORE<span>Studio Café</span></a>',
  links:Object.entries(links).map(([id,label])=>`<a href="#${id}">${label}</a>`).join(''),
  filters:categories.map((name,i)=>`<button aria-pressed="${i===0}" aria-controls="dishes">${name}</button>`).join(''),
  dishes:items.map(([file,name,price,description],i)=>`<article data-group="${Math.floor(i/3)}">
    <div class="crop">${image(file,name)}</div>
    <small>${categories[Math.floor(i/3)]}</small>
    <h3><span>${name}</span><b>RM${price}</b></h3><p>${description}</p>
  </article>`).join(''),
  features:features.map(([file,alt,title,copy],i)=>`<article>${image(file,alt)}<h3><i>0${i+1}</i>${title}</h3><p>${copy}</p></article>`).join(''),
  photos:Object.entries(photos).map(([file,alt])=>`<button class="crop" aria-label="Enlarge photo of ${alt.toLowerCase()}">${image(file,alt)}</button>`).join(''),
  details:Object.entries({Address:contact.address,'Opening hours':contact.hours,Phone:contact.phone,Instagram:social(contact.instagramUrl,'Instagram')})
    .map(([name,value])=>`<div><dt>${name}</dt><dd>${value||'Demo · To be confirmed'}</dd></div>`).join(''),
  whatsapp:social(contact.whatsappUrl,'Contact on WhatsApp'),
  socials:social(contact.instagramUrl,'Instagram')+social(contact.whatsappUrl,'WhatsApp')
}
const html = readFileSync('page.html','utf8').replace(/{{(\w+)}}/g,(_,key)=>components[key])
mkdirSync('dist',{recursive:true})
for (const path of ['assets','fonts','styles.css','site.js','favicon.svg']) cpSync(path,'dist/'+path,{recursive:true})
writeFileSync('dist/index.html',html)

