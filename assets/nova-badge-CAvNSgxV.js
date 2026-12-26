var e=`import { element } from 'tachyscope';
import { badge, paints } from '../press';
import { nova } from '../prints';

export default element({
  id: 'nova-badge', kind: 'button', name: 'Nova bubble',
  line: 'Press the bubble to set the star in motion.', paper: '#ffb2ca',
  sample: '<button type="button">Spark it</button>',
  params: paints('#e9ff59', '#ff916a'),
  setup(s) { return badge(s, nova, 'bubble'); },
});
`;export{e as default};