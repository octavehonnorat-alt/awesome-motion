var e=`import { element } from 'tachyscope';
import { textile, paints } from '../press';
import { cassette } from '../prints';

export default element({
  id: 'cassette-textile', kind: 'surface', name: 'Mixtape compass',
  line: 'Each tape turns to face your pointer.', paper: '#cfc4ff',
  sample: '<div></div>',
  params: paints('#fa80bd', '#fce654'),
  setup(s) { return textile(s, cassette, 'tilt'); },
});
`;export{e as default};