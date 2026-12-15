import { useEffect, useState, type SubmitEvent } from "react";


export function DiakLists() {
   
    interface Diak {
        id: number;
        nev: string;
        age: number;
        gender: string;
        szak: string;
        mesterKepzesE: boolean;
    }

    const apiUrl = "http://localhost:8080/diakok";

    const [diak, setDiak] = useState<Diak[]>([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [gender, setGender] = useState("");
    const [szak, setSzak] = useState("");
    const [MesterKepzesE, setMesterKepzesE] = useState(true);
    const[formError, setformError] = useState("");
    const[formSuccess, setformSuccess] = useState("");

    useEffect(() => {
        const adatLekeres = async () => {
            try {
                const response = await fetch(apiUrl);
                if(!response.ok) {
                    throw new Error("Hiba a diákok lekérése során");
                }
                const data: Diak[] = await response.json();
                setDiak(data);

           } catch (err) {
                console.log(err)
                setError(
                    err instanceof Error ? err.message : "Ismeretlen hiba történt"
                )
            } finally {
                setLoading(false)
            }
        }
         adatLekeres();
    }, [])
    if (error){
        return <p>{error}</p>
    }
    if (loading){
        return <p>Loading...</p>
    }

    async function adatFelvetel(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        setformError("");
        setformSuccess("");

         if (!name.trim()) {
            setformError("A diák neve kötelező");
            return;
        }

        const ujDiak = {
            nev: name,
            age: Number(age),
            gender: gender,
            szak: szak,
            mesterKepzesE: MesterKepzesE
        }

        try {
            const response = await fetch(apiUrl, {
                method: "POST",
                headers: { "Content-Type": "Application/json" },
                body: JSON.stringify(ujDiak)
            })
            if (!response.ok) {
                throw new Error("hiba a diák mentésekor")
            }
           
            const savedDiak: Diak = await response.json();
            setDiak((elozo) => [...elozo, savedDiak])
            setName("");
            setAge("");
            setGender("");
            setSzak("");
            setMesterKepzesE(true);
            setformSuccess("sikeres mentés történt")


        } catch (err) {
            console.log(err)
            setformError(err instanceof Error ? err.message : "ismeretlen hiba történet")
        }

    return<>
    <h2>Diákok listája</h2>
    <form onSubmit={adatFelvetel}>
        <label htmlFor="name">
        Add meg a diák nevét:
        <input type="text" name="name" id="name" value={name} onChange={(e) => setName(e.target.value)} />
        </label>

        <br />

         <label htmlFor="age">
        Add meg a diák korát:
        <input type="text" name="age" id="age" value={age} onChange={(e) => setAge(e.target.value)} />
        </label>

        <br />

        <label htmlFor="gender">
        Add meg a diák nemét:
        <input type="text" name="gender" id="gender" value={gender} onChange={(e) => setGender(e.target.value)} />
        </label>

        <br />

        <label htmlFor="szak">
        Add meg a diák szakját:
        <input type="text" name="szak" id="szak" value={szak} onChange={(e) => setSzak(e.target.value)} />
        </label>

        <br />

        <label htmlFor="MesterKepzesE">
        Mesterképzésben részt vesz?
        <input type="checkbox" name="MesterKepzesE" id="MesterKepzesE" checked={MesterKepzesE} onChange={(e) => setMesterKepzesE(Boolean(e.target.checked))} />
        </label>
        <button type="submit">Diák hozzáadása</button>
        </form>

         {formError && <p>{formError}</p>}
        {formSuccess && <p>{formSuccess}</p>}

        {diak.length === 0 ?
    (<p>Nincs megjeleníthető diák.</p>)
    : (
        <ul>
            {diak.map((diak) => (
                <li key={diak.id}>
                    {diak.nev} - {diak.age} - {diak.gender} - {diak.szak}  
                </li>
            ))}
        </ul>)
      
    }

             



    </>




}
}