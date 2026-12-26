var e=`import { element } from 'tachyscope';
import { toy, paints } from '../press';
import { cassette } from '../prints';

export default element({
  id: 'cassette-toy', kind: 'object', name: 'Mixtape swings',
  line: 'Two spools turn under a bouncing meter. Click and the tape swings.', paper: '#cfc4ff',
  sample: '<button type="button" aria-label="Animate the tape"></button>',
  params: paints('#fa80bd', '#fce654'),
  setup(s) { return toy(s, cassette, 'swing'); },
});
`;export{e as default};