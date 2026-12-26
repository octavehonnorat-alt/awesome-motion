var e=`import { element } from 'tachyscope';
import { chase, paints } from '../press';
import { summit } from '../prints';

export default element({
  id: 'summit-chase', kind: 'loader', name: 'Alpine duet',
  line: 'Two prints of a mountain pull each other along a dotted path.', paper: '#d4e5ff',
  sample: '<div></div>',
  params: paints('#6186f7', '#ff8021'),
  setup(s) { return chase(s, summit, 'pair'); },
});
`;export{e as default};