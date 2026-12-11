import React from 'react';

import CMS from 'decap-cms-app';

// Site fonts and base styles for the preview pane (output as cms.css)
import '../base.css';

import IndexPagePreview from './preview-templates/IndexPagePreview';
import AboutPagePreview from './preview-templates/AboutPagePreview';
import EventsPagePreview from './preview-templates/EventsPagePreview';
import HirePagePreview from './preview-templates/HirePagePreview';
import ResultsPagePreview from './preview-templates/ResultsPagePreview';
import TimesPagePreview from './preview-templates/TimesPagePreview';
import ContactPagePreview from './preview-templates/ContactPagePreview';
import PhotosPagePreview from './preview-templates/PhotosPagePreview';

import CSSInjector from './CSSInjector';

CMS.registerPreviewTemplate('index', (props) => (
  <CSSInjector document={props.document}>
    <IndexPagePreview {...props} />
  </CSSInjector>
));

CMS.registerPreviewTemplate('about', (props) => (
  <CSSInjector document={props.document}>
    <AboutPagePreview {...props} />
  </CSSInjector>
));

CMS.registerPreviewTemplate('events', (props) => (
  <CSSInjector document={props.document}>
    <EventsPagePreview {...props} />
  </CSSInjector>
));

CMS.registerPreviewTemplate('hire', (props) => (
  <CSSInjector document={props.document}>
    <HirePagePreview {...props} />
  </CSSInjector>
));

CMS.registerPreviewTemplate('results', (props) => (
  <CSSInjector document={props.document}>
    <ResultsPagePreview {...props} />
  </CSSInjector>
));

CMS.registerPreviewTemplate('times', (props) => (
  <CSSInjector document={props.document}>
    <TimesPagePreview {...props} />
  </CSSInjector>
));

CMS.registerPreviewTemplate('contact', (props) => (
  <CSSInjector document={props.document}>
    <ContactPagePreview {...props} />
  </CSSInjector>
));

CMS.registerPreviewTemplate('photos', (props) => (
  <CSSInjector document={props.document}>
    <PhotosPagePreview {...props} />
  </CSSInjector>
));
