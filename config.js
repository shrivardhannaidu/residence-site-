// ===== EDIT THIS FILE TO REUSE THE TEMPLATE. Items in [BRACKETS] are placeholders. =====
export const FRAME_COUNT=300;
export const fr=(n)=>`${import.meta.env.BASE_URL}frames/f${String(n).padStart(3,'0')}.jpg`;
export const P={
 name:'[Project Name]',tag:'Residences by [Developer Name]',
 whatsapp:'910000000000', // country code + number, digits only
 phone:'[+00 00000 00000]',email:'[hello@yourproject.com]',address:'[Site address, City]',rera:'[RERA / Registration No.]',
 nav:[['Walkthrough','walkthrough'],['Introduction','intro'],['Residences','residences'],['Interiors','interiors'],['Amenities','amenities'],['Location','location'],['Enquire','enquire']],
 captions:[
  {at:[0,.16],t:'A Landmark in the Making',s:'Rising above the skyline.'},
  {at:[.2,.38],t:'Designed Around You',s:'Balconies that open the home to the city.'},
  {at:[.45,.72],t:'Spaces That Inspire',s:'Light, material and proportion, composed with care.'},
  {at:[.8,1],t:'Experience Elevated Living',s:'Your view, above it all.'}],
 intro:{h:'A residence composed like a landmark.',p:'[Project description — replace with 2–3 sentences about the development, its site and its vision.]',
  pillars:[['Philosophy','[Architectural philosophy placeholder.]'],['Lifestyle','[Lifestyle concept placeholder.]'],['Craft','[Materials & finishes placeholder.]']]},
 residences:[
  {k:'2 BHK',f:100,size:'[Carpet area]',pts:['[Bedrooms: 2]','[Bathrooms: —]','[Balcony: —]','[Price: on request]']},
  {k:'3 BHK',f:150,size:'[Carpet area]',pts:['[Bedrooms: 3]','[Bathrooms: —]','[Balcony: —]','[Price: on request]']},
  {k:'4 BHK',f:250,size:'[Carpet area]',pts:['[Bedrooms: 4]','[Bathrooms: —]','[Balcony: —]','[Price: on request]']}],
 interiors:[['Living room',100,'md:col-span-7 aspect-[16/10]'],['Master bedroom',150,'md:col-span-5 aspect-[4/5] md:mt-24'],['Bathrooms',200,'md:col-span-5 aspect-[4/5]'],
  ['Balcony',250,'md:col-span-7 aspect-[16/10] md:mt-24'],['Dining area',125,'md:col-span-6 aspect-[3/2]'],['Modular kitchen',175,'md:col-span-6 aspect-[3/2]']],
 amenities:['Swimming pool','Fitness centre','Landscaped gardens','Clubhouse',"Children's play area",'Jogging track','Yoga space','Multipurpose hall'],
 location:{p:'[Location overview — neighbourhood, micro-market, setting.]',
  conn:['[Metro / rail — distance TBC]','[Airport — distance TBC]','[Highway / arterial road — TBC]','[Business district — TBC]'],
  near:['[Schools]','[Hospitals]','[Retail & dining]','[Parks]']},
 gallery:[1,50,100,150,200,250,300,125],
 social:['Instagram','Facebook','LinkedIn','YouTube']};
