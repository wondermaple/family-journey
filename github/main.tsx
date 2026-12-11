import React from 'react';
import {createRoot} from 'react-dom/client';
import PublicJourney from '../app/public-journey';
import '../app/globals.css';

const root=createRoot(document.getElementById('root')!);
// Live RSVP code is only loaded after a visitor opens the dedicated guest route.
if(window.location.pathname.includes('/guests')){
 void import('../app/guests-client').then(({default:Guests})=>root.render(<Guests/>));
}else{
 root.render(<PublicJourney/>);
}
