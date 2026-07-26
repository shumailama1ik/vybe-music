

const artistAvatarMap = {
  'Ava Monroe': '/artists/ava-monroe.jpg',
  'Jaxon Reed': '/artists/jaxon-reed.jpg',
  'Luna Skye': '/artists/luna-skye.jpg',
  'Kane Riggs': '/artists/kane-riggs.jpg',
  'Iron Echo': '/artists/iron-echo.jpg',
  'Dez Calloway': '/artists/dez-calloway.jpg',
  'Milo Rain': '/artists/milo-rain.jpg',
  'Nora Blue': '/artists/nora-blue.jpg',
  'Wesley Frost': '/artists/wesley-frost.jpg',
  'Arjun Vashisht': '/artists/arjun-vashisht.jpg',
  'Meera Chopra': '/artists/meera-chopra.jpg',
  'Rohan Malhotra': '/artists/rohan-malhotra.jpg',
  'Trey Bandz': '/artists/trey-bandz.jpg',
  'Zane Cross': '/artists/zane-cross.jpg',
  'Kadeem Storm': '/artists/kadeem-storm.jpg',
  'Kira Volt': '/artists/kira-volt.jpg',
  'Theo Nyx': '/artists/theo-nyx.jpg',
  'DJ Solace': '/artists/dj-solace.jpg',
}


const fallbackAvatar = '/artists/default-artist.jpg'

export const getArtistAvatar = (artistName) => {
  return artistAvatarMap[artistName] || fallbackAvatar
}