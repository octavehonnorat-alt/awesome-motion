var e=`import { element } from 'tachyscope';
import { chase, paints } from '../press';
import { cassette } from '../prints';

export default element({
  id: 'cassette-chase', kind: 'loader', name: 'Mixtape echoes',
  line: 'Two smaller copies chase the tape.', paper: '#cfc4ff',
  sample: '<div></div>',
  params: paints('#fa80bd', '#fce654'),
  setup(s) { return chase(s, cassette, 'echo'); },
});
`;export{e as default};