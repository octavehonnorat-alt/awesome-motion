var e=`import { element } from 'tachyscope';
import { curtain, paints } from '../press';
import { cassette } from '../prints';

export default element({
  id: 'cassette-curtain', kind: 'reveal', name: 'Mixtape fold',
  line: 'The tape leads a fold reveal. Click to replay.', paper: '#cfc4ff',
  sample: '<button type="button">Rewind ↻</button>',
  params: paints('#fa80bd', '#fce654'),
  setup(s) { return curtain(s, cassette, 'fold'); },
});
`;export{e as default};