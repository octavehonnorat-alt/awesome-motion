var e=`import { element } from 'tachyscope';
import { badge, paints } from '../press';
import { cassette } from '../prints';

export default element({
  id: 'cassette-badge', kind: 'button', name: 'Mixtape key',
  line: 'Press the key to set the tape in motion.', paper: '#cfc4ff',
  sample: '<button type="button">Rewind</button>',
  params: paints('#fa80bd', '#fce654'),
  setup(s) { return badge(s, cassette, 'key'); },
});
`;export{e as default};