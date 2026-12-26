var e=`import { element } from 'tachyscope';
import { toy, paints } from '../press';
import { gem } from '../prints';

export default element({
  id: 'gem-toy', kind: 'object', name: 'Crystal jumps',
  line: 'Light skips across shifting facets. Click and the diamond jumps.', paper: '#ffdee4',
  sample: '<button type="button" aria-label="Animate the diamond"></button>',
  params: paints('#96aaff', '#ff91ca'),
  setup(s) { return toy(s, gem, 'jump'); },
});
`;export{e as default};