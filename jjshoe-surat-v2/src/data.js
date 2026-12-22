// Edit business details here
export const BIZ = {
  name: 'JiShoe', city: 'Surat', area: 'Surat, Gujarat',
  phone: '+91 7016703983', wa: '917016703983',
  email: 'support.zcoated@gmail.com', hours: 'Mon – Sun : 10 AM – 8 PM',
}
export const wa = (t = 'Hi, I want to book a shoe pickup in Surat.') => `https://wa.me/${BIZ.wa}?text=${encodeURIComponent(t)}`
export const SITE = 'https://zcoated.com/assets/'
export const VIDEO_HERO = 'https://res.cloudinary.com/dy0rbvf84/video/upload/q_auto/f_auto/v1781690179/shoes_mp969j.mp4'
export const VIDEO_SERVICE = 'https://zcoated.com/Video/service%20page.mp4'

const ga = 'DRWD0BQf.png BAGxHe5m.jpg Ban1-dNs.png _2OvUl8F.png BmsAiYaf.png BJqgdKOK.png DaLvp0lK.png C_4GTQxC.png BWlUuHlm.png Arr8fTYZ.png BNxxasJS.png BdzyIpf0.png CWLnHy_C.png BZ7Ujzzs.png 3abaxKkQ.png DTpG_5xI.png Cyg4aSMn.png DkJ5WSKv.png DC5gPaUc.png DheKsk_F.png CBLQmbxT.png s6zm0EQc.png BoiQimrG.png DuHlBvl7.png KdlEFBSs.png C8bRjXpL.png DnAWnSIo.png 6jKI6zzn.png UbeJOkMK.png CO9-Dhu1.png'.split(' ')
const titles = 'Cleaned sneaker after deep cleaning service|Suede shoe care and restoration result|Detailed sole cleaning and care result|White sneaker refreshed after cleaning|Detailed shoe cleaning result|Premium shoe care finish|Final shoe restoration finish|Leather shoe repair result|Premium bag repair result|Premium shoe refresh|Sports shoe cleaning|Shoe stain removal|Shoe upper restoration|Shoe color refresh|Complete shoe care|Luxury shoe revival|Leather shine restoration|Heel finish repair|Canvas shoe makeover|Signature shoe restore|Studio shoe polishing|Sneaker sparkle transformation|Deep restoration|Classic shoe clean|Premium detail restoration|Fresh finish|Leather makeover|Sole brightening|Showroom restoration|Ultimate shine'.split('|')
export const GALLERY = ga.map((f, i) => ({ file: `Before-after${i + 1}-${f}`, title: titles[i] }))

export const SERVICES = [
  ['wash-VqEjq0bQ.jpg','Shoe Cleaning','Deep cleaning that removes dirt, stains, and odors using laboratory-grade solutions.'],
  ['Repair-BJ48zcXL.jpg','Shoe Repair','Expert sole replacement, stitching, and structural repairs by master craftsmen.'],
  ['Bag repair-B3MIoKI4.jpg','Bag Cleaning and Repair','Luxury handbag and backpack restoration with premium leather conditioning and stain care.'],
  ['p-7-CkXIgdBm.jpg','Sneaker Restoration','Full restoration including repainting, de-yellowing, and custom finishing for a like-new look.'],
]
export const EXTRA_IMAGES = ['p-9-Cn5N322B.jpg','shoe4-Bn_Hdee5.jpg']
export const WHY = [
  ['Sneaker Specialists','Dedicated experts for premium sneakers, formal shoes, and luxury bags.'],
  ['Free Pickup & Delivery','Doorstep pickup and safe return with easy scheduling and live support.'],
  ['Laboratory-Grade Cleaning','Safe solutions for stain removal, odor control, and material protection.'],
  ['Repair & Restoration','Sole work, stitching, recoloring, and full restoration for like-new finish.'],
  ['Trusted Process','Quality checks at every stage to ensure premium and consistent results.'],
  ['Fast Turnaround','Quick delivery timeline without compromising care and craftsmanship.'],
]
export const STEPS = [
  ['Book Your Service','Choose your service and schedule your order in just a few clicks.'],
  ['Free Doorstep Pickup','We pick up your shoes & bags from your home at your convenience.'],
  ['Professional Cleaning & Repair','Our experts clean, restore, and repair your items with premium care.'],
  ['Delivered Like New','Get your items delivered back fresh, clean, and looking brand new.'],
]
export const PRICES = {
  'Shoe Cleaning': ['From light daily wear refresh to premium branded sneaker care.', [['Basic Cleaning','Light dirt, daily use shoes','₹399'],['Deep Cleaning','Most Popular','₹499'],['Premium Sneaker Spa','Like-new finish, branded shoes','₹699']]],
  'Shoe Repair': ['Smart repair options for stitching, heels, soles, and full restoration.', [['Minor Repair','Glue, stitching','₹399'],['Heel Repair','Heels fix','₹499'],['Sole Repair','Most demanded','₹499'],['Full Restoration','Complete makeover','₹999 - ₹1499']]],
  'Cleaning + Repair Combo': ['Best-value bundles for customers who want cleaning and repair together.', [['Basic Clean + Minor Repair','Best Seller','₹799'],['Deep Clean + Repair','High value','₹999'],['Premium + Full Restore','Premium users','₹1499']]],
  'Multi Shoes Combo': ['Better pricing for multiple pairs with strong margin and customer value.', [['2 Shoes Basic','Value pack','₹749'],['2 Shoes Deep','Most Popular','₹899'],['3 Shoes Basic','Budget combo','₹1099'],['3 Shoes Deep','High profit','₹1349']]],
}
export const FAQ = [
  ['Why choose JiShoe for premium shoe care in Surat?','JiShoe combines premium shoe cleaning, sneaker restoration, repair support, and doorstep pickup in Surat so customers can get convenient, reliable care for daily wear and luxury pairs.'],
  ['Does JiShoe offer sneaker cleaning and restoration in Surat?','Yes. JiShoe offers sneaker cleaning, deep cleaning, stain removal, whitening support, and restoration for fashion sneakers, sports shoes, and premium pairs.'],
  ['Can I book shoe pickup and delivery with JiShoe?','Yes. Customers can contact JiShoe for free pickup and delivery support in Surat for shoe cleaning, shoe repair, and restoration services.'],
]
