var e=`import { element } from 'tachyscope';
import { textile, paints } from '../press';
import { radar } from '../prints';

export default element({
  id: 'radar-textile', kind: 'surface', name: 'Sonar scatter',
  line: 'Stir a loose pattern of radar prints.', paper: '#a9e3ce',
  sample: '<div></div>',
  params: paints('#66f4ae', '#ffff54'),
  setup(s) { return textile(s, radar, 'scatter'); },
});
`;export{e as default};