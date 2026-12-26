var e=`import { element } from 'tachyscope';
import { chase, paints } from '../press';
import { nova } from '../prints';

export default element({
  id: 'nova-chase', kind: 'loader', name: 'Nova echoes',
  line: 'Two smaller copies chase the star.', paper: '#ffb2ca',
  sample: '<div></div>',
  params: paints('#e9ff59', '#ff916a'),
  setup(s) { return chase(s, nova, 'echo'); },
});
`;export{e as default};