var e=`import { element } from 'tachyscope';
import { badge, paints } from '../press';
import { gem } from '../prints';

export default element({
  id: 'gem-badge', kind: 'button', name: 'Crystal pin',
  line: 'Press the pin to set the diamond in motion.', paper: '#ffdee4',
  sample: '<button type="button">Polish</button>',
  params: paints('#96aaff', '#ff91ca'),
  setup(s) { return badge(s, gem, 'pin'); },
});
`;export{e as default};