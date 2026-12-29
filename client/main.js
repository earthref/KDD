import {Meteor} from 'meteor/meteor';

// First, so the session is presented before any other method is called.
import './modules/common/session';

import React from 'react';
import {render} from 'react-dom';

import App from './app';

Meteor.startup(() => {
  render(<App/>, document.getElementById('react-root'));
});