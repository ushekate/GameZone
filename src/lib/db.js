import PocketBase from 'pocketbase';
const pbplayer = new PocketBase('http://127.0.0.1:8090');
pbplayer.autoCancellation(false);
export default pbplayer;