import React from "react";
import Button from "@mui/material/Button";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import CssBaseline from "@mui/material/CssBaseline";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Todo from "./Todo";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import { useContext, useState, useEffect } from "react";
import { TodosContext } from "./Contexts/todosContext";
import { v4 as uuidv4 } from "uuid";

export default function List() {
  const { todos, setTodos } = useContext(TodosContext);

  const [titleInput, setTitleInput] = useState("");
  const [displayedTodosType, setDisplayedTodosType] = useState("all");
  const completedTodos = todos.filter((t) => {
    return t.isCompleted;
  });

  const notCompletedTodos = todos.filter((t) => {
    return !t.isCompleted;
  });

  let todosToBeRendered = todos;

  if (displayedTodosType == "completed") {
    todosToBeRendered = completedTodos;
  } else if (displayedTodosType == "non-completed") {
    todosToBeRendered = notCompletedTodos;
  } else {
    todosToBeRendered = todos;
  }

  const todosJsx = todosToBeRendered.map((t) => {
    return <Todo key={t.id} todo={t} />;
  });

  useEffect(() => {
    try {
      const storageTodos = JSON.parse(localStorage.getItem("todos"));

      if (Array.isArray(storageTodos)) {
        setTodos(storageTodos);
      } else {
        setTodos([]);
      }
    } catch {
      setTodos([]);
    }
  }, []);
  function changeDisplayedType(e) {
    setDisplayedTodosType(e.target.value);
  }

  function handleAddClick() {
    const newTodo = {
      id: uuidv4(),
      title: titleInput,
      details: "",
      isCompleted: false
    };
    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    setTitleInput("");
  }

  return (
    <div>
      <CssBaseline />
      <Container maxWidth="sm">
        <Card
          sx={{
            width: "100%",
            maxWidth: "500px",
            maxHeight: "100%",
            overflow: "scroll",
            margin: "0 auto"
          }}
        >
          <CardContent>
            <Typography variant="h2">مهامي</Typography>
            <hr></hr>
            <ToggleButtonGroup
              value={displayedTodosType}
              onChange={changeDisplayedType}
            >
              <ToggleButton value="all">الكل</ToggleButton>
              <ToggleButton value="completed">منجز</ToggleButton>
              <ToggleButton value="non-completed">غير منجز</ToggleButton>
            </ToggleButtonGroup>
            {todosJsx}

            <Grid container style={{ marginTop: "20px" }} spacing={2}>
              <Grid
                container
                size={8}
                spacing={1}
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center"
                }}
              >
                <TextField
                  style={{ width: "100%" }}
                  id="outlined-basic"
                  label="عنوان المهمة"
                  variant="outlined"
                  value={titleInput}
                  onChange={(e) => {
                    setTitleInput(e.target.value);
                  }}
                />
              </Grid>
              <Grid
                container
                size={4}
                spacing={1}
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center"
                }}
              >
                <Button
                  style={{ width: "100%", height: "100%" }}
                  variant="contained"
                  onClick={() => {
                    handleAddClick();
                  }}
                  disabled={titleInput.length == 0 ? true : false}
                >
                  إضافة
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>
    </div>
  );
}
