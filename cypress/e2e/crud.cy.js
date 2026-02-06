describe("API Automation - JSONPlaceholder CRUD", () => {
  const baseUrl = "https://jsonplaceholder.typicode.com";
  let postId;


  it("POST - Create a new post", () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/posts`,
      body: {
        title: 'Cypress API Testing',
        body: 'Testing without plugins is easy!',
        userId: 1
      }
    }).then((response) => {
      expect(response.status).to.eq(201); 
      expect(response.body).to.have.property('title', 'Cypress API Testing');
      postId = response.body.id; 
    });
  });

  it("GET - Retrieve the created post", () => {
    
    cy.request('GET', `${baseUrl}/posts/1`).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id', 1);
      expect(response.body.title).to.be.a('string');
    });
  });


  it("PUT - Update an existing post", () => {
    cy.request({
      method: 'PUT',
      url: `${baseUrl}/posts/1`,
      body: {
        id: 1,
        title: 'Updated Title',
        body: 'Updated body content',
        userId: 1
      }
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.title).to.eq('Updated Title');
    });
  });


  it("DELETE - Remove the post", () => {
    cy.request({
      method: 'DELETE',
      url: `${baseUrl}/posts/1`
    }).then((response) => {
      expect(response.status).to.eq(200);
    });
  });
});