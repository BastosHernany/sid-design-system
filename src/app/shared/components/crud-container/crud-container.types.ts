export interface CrudItemAddress {
  subAttribute1String: string; // logradouro
  subAttribute2String: string; // numero
  subAttribute3String: string; // bairro
  subAttribute4String: string; // cidade
  subAttribute5String: string; // estado
  subAttribute6String: string; // cep
  subAttribute7String?: string; // complemento
}

export class CrudItem {
  constructor(
    public id: number = 0,
    public attribute1String: string = '',
    public attribute2String: string = '',
    public attribute3Number: number = 0,
    public attribute4Number: number = 0,
    public attribute5Boolean: boolean = false,
    public attribute6Boolean: boolean = false,
    public attribute7ArrayString: string[] = [],
    public attribute8ArrayString: string[] = [],
    public attribute9Object: {
      subAttribute1String: string;
      subAttribute2String: string;
      subAttribute3Number: number;
      subAttribute4Boolean: boolean;
    } = { subAttribute1String: '', subAttribute2String: '', subAttribute3Number: 0, subAttribute4Boolean: false },
    public attribute10String: string = '',
    public attribute11String: string = '',
    public attribute12Number: number = 0,
    public attribute13Object: CrudItemAddress = {
      subAttribute1String: '',
      subAttribute2String: '',
      subAttribute3String: '',
      subAttribute4String: '',
      subAttribute5String: '',
      subAttribute6String: '',
    },
    public attribute14String: string = '',
    public attribute15String: string = '',
    public attribute16String: string = '',
    public attribute17String: string = '',
    public attribute18Number: number = 0,
    public attribute19Number: number = 0,
    public completed: boolean = false,
    public isSelected: boolean = false
  ) {}
}
