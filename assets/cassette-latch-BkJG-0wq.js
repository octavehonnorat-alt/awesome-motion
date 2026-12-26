var e=`import { element } from 'tachyscope';
import { latch, paints } from '../press';
import { cassette } from '../prints';

export default element({
  id: 'cassette-latch', kind: 'toggle', name: 'Mixtape vault',
  line: 'The knob leaps across the track as the tape changes sides.', paper: '#cfc4ff',
  sample: '<button type="button" aria-label="Enable Mixtape"></button>',
  params: paints('#fa80bd', '#fce654'),
  setup(s) { return latch(s, cassette, 'vault'); },
});
`;export{e as default};