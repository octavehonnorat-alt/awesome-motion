var e=`import { element } from 'tachyscope';
import { lettering, paints } from '../press';
import { eye } from '../prints';

export default element({
  id: 'eye-lettering', kind: 'type', name: 'Blink float type',
  line: 'An eye rides above the letters as they float.', paper: '#f8aac9',
  sample: '<h2>Look</h2>',
  params: paints('#6c69ff', '#ffb426'),
  setup(s) { return lettering(s, eye, 'float'); },
});
`;export{e as default};