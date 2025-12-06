// Some ideas for a web app that helps professional chefs to write and organise prep lists

class PrepCategory {
  id: number;
  name: string;
}

type PrepItemId = {
  id: string;
};

class PrepItem {
  id: number;
  name: string;
  category: PrepCategory;
}

class Recipe {
  id: number;
  name: string;
  prepItems: PrepItem[];
}

type PrepListId = {
  id: string;
};

class PrepList {
  id: number;
  name: string;
  recipes: Recipe[];
}

type ChefId = {
  id: string;
};

class Chef {
  id: number;
  name: string;
}

enum PrepTaskStatus {
  PENDING,
  IN_PROGRESS,
  COMPLETED,
  CANCELLED,
}

class PrepTask {
  id: number;
  prepItem: PrepItemId;
  chef: ChefId;
  quantity: string;
  prepList: PrepListId;
  status: PrepTaskStatus;
}
