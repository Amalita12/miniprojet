const prompt = require ("prompt-sync")();
let tasks= [];
let idcounter=1;

function ajouteruneTâche(description){
    let task ={
        id :idcounter,
        description: description,
        isDone : false
    }
    tasks.push(task);
    idcounter = idcounter + 1;
    console.log ("Tâche ajoutée avec ID:", task.id)
}
function listedesTâches(){
if (tasks.length===0){
    console.log("aucune tâche disponible");

} else{
    console.log("Liste des tâches:");
    for (let i = 0; i< tasks.length; i++){
        let task = tasks[i];
        console.log("ID:", task.id, "Description:", task.description, "Complétée", task.isDone);
        if (task.isDone){
            console.log("Tâche ID", task.id, "marquée comme complétée.");
        } else{
            console.log("Tâche ID", task.id, "non trouvée.");
        } 
    }
} 
} 
function modifieruneTâche(id){
    for (let i =0; i<tasks.length; i++){
        if (tasks[i].id===id){
            tasks[i].isDone=true;
            break;
        }
    }
} 
function marqueruneTâchecommecomplétée(id){
    let task = null;
    for (let i=0; i<tasks.length; i++){
        if (tasks[i].id===id){
            task=tasks[i];
            break;
        }
    }
}
function rechercheruneTâcheparID(id){
    let index = -1;
    for (let i=0; i<tasks.length; i++){
        if (tasks[i].id===id){
            index = i;
            break;
        }
    }
}
function suuprimeruneTâche(id){
    let index = -1;
    for (let i=0; i<tasks.length; i++){
        if (tasks[i].id===id){
            index=i
            break;
        }
    }
    if (index!==-1){
        tasks.splice(index,1);
        console.log("tache ID", id, "supprimée");

    } else{
        console.log("tache ID", id, "non trouvée")
    }
}
function afficherleMenu(){
    console.log("Menu:");
    console.log ("1. Ajouter une tache");
    console.log("2. Lister les taches");
    console.log("3. Modifier une tache");
    console.log("4. Marquer une tache comme complétée");
    console.log("5. Rechercher une tache ");
    console.log("6. Supprimer une tache");
    console.log("0. Quitter "); 
}
let continuer = true;
 while (continuer){
    afficherleMenu();
    let choix = prompt ("Entrez votre choix: ");
    switch (choix){
        case "1":
            let description = prompt ("Entrez la description de la tache: ");
            ajouteruneTâche(description);
            break;
            case "2":
                listedesTâches();
                break;
                case "3":
                    let id = prompt ("Entrez l'ID de la tache à modiifier:");
                    modifieruneTâche(id);
                    break;
                    case "4":
                        let completeId = prompt ("Entrez l'ID de la tache à marquer comme complétée: ");
                        marqueruneTâchecommecomplétée(completeId);
                        break;
                        case "5":
                            let searchId= prompt ("Entrez l'ID de la tache à rechercher: ");
                            rechercheruneTâcheparID(searchId);
                            break;
                            case "6":
                                let deleteId = prompt (" Entrez l'ID de la tache à supprimer :");
                                suuprimeruneTâche(deleteId);
                                break;
                                case "0":
                                     continuer = false;
                                     console.log("Au revoir!");
                                     break;
                                     default:
                                        console.log ("Choix invalide, veuillez réessayer: ");
                                        break;

    }
 }