var e=`import { element } from 'tachyscope';
import { flock, paints } from '../press';
import { cassette } from '../prints';

export default element({
  id: 'cassette-flock', kind: 'cursor', name: 'Mixtape mirrors',
  line: 'Four copies of the tape mirror your movements.', paper: '#cfc4ff',
  sample: '<div></div>',
  params: paints('#fa80bd', '#fce654'),
  setup(s) { return flock(s, cassette, 'mirror'); },
});
`;export{e as default};