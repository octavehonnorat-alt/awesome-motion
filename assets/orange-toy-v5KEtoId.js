var e=`import { element } from 'tachyscope';
import { toy, paints } from '../press';
import { orange } from '../prints';

export default element({
  id: 'orange-toy', kind: 'object', name: 'Citrus swings',
  line: 'Eight juicy segments pull apart. Click and the slice swings.', paper: '#fff0a3',
  sample: '<button type="button" aria-label="Animate the slice"></button>',
  params: paints('#ff8524', '#ffc341'),
  setup(s) { return toy(s, orange, 'swing'); },
});
`;export{e as default};