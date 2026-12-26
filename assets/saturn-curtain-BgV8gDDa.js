var e=`import { element } from 'tachyscope';
import { curtain, paints } from '../press';
import { saturn } from '../prints';

export default element({
  id: 'saturn-curtain', kind: 'reveal', name: 'Saturn sweep',
  line: 'The planet leads a sweep reveal. Click to replay.', paper: '#bce8ff',
  sample: '<button type="button">Explore ↻</button>',
  params: paints('#799aff', '#ffc957'),
  setup(s) { return curtain(s, saturn, 'sweep'); },
});
`;export{e as default};