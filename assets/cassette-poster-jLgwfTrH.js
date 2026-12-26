var e=`import { element } from 'tachyscope';
import { poster, paints } from '../press';
import { cassette } from '../prints';

export default element({
  id: 'cassette-poster', kind: 'card', name: 'Mixtape postcard',
  line: 'Tilt the postcard to bring the tape to life.', paper: '#cfc4ff',
  sample: '<button type="button">Mixtape No. 15</button>',
  params: paints('#fa80bd', '#fce654'),
  setup(s) { return poster(s, cassette, 'postage'); },
});
`;export{e as default};